/** What plays the melody */
type Voice = 'bell' | 'harp' | 'flute'

interface Song {
  voice: Voice
  /** Length of a bar in seconds */
  bar: number
  /** The chord of each bar and its melody: evenly spaced notes, "-" lets the last one ring */
  bars: [chord: string, melody: string][]
}

/** Written for the game, so they need no license */
export const songs = {
  meadow: {
    voice: 'harp',
    bar: 3.6,
    bars: [
      ['C3 G3 E4', 'E5 - G5 -'],
      ['A2 E3 C4', 'A5 - G5 E5'],
      ['F3 A3 C4', 'D5 - C5 -'],
      ['G3 B3 D4', 'D5 - - -'],
      ['C3 G3 E4', 'E5 - G5 C6'],
      ['A2 E3 C4', 'A5 - - G5'],
      ['F3 A3 C4', 'A5 G5 E5 -'],
      ['G3 B3 D4', 'D5 - - -'],
      ['A2 E3 C4', 'C5 - E5 -'],
      ['E3 G3 B3', 'G5 - E5 -'],
      ['F3 A3 C4', 'A5 - C6 -'],
      ['C3 G3 E4', 'G5 - - -'],
      ['F3 A3 C4', 'A5 - G5 F5'],
      ['C3 G3 E4', 'E5 - C5 -'],
      ['G3 B3 D4', 'D5 - E5 D5'],
      ['C3 G3 E4', 'C5 - - -'],
    ],
  },
  river: {
    voice: 'harp',
    bar: 3.9,
    bars: [
      ['D3 A3 F#4', 'D4 A4 D5 F#5 - -'],
      ['B2 F#3 D4', 'B3 F#4 B4 D5 - -'],
      ['G2 D3 B3', 'G4 B4 D5 G5 - F#5'],
      ['A2 E3 C#4', 'E5 - C#5 A4 - -'],
      ['D3 A3 F#4', 'D4 A4 D5 A5 - F#5'],
      ['B2 F#3 D4', 'B4 D5 F#5 B5 - A5'],
      ['G2 D3 B3', 'G5 - D5 B4 - D5'],
      ['A2 E3 C#4', 'E5 - - A4 - -'],
      ['G2 D3 B3', 'G4 B4 D5 B5 - A5'],
      ['F#3 A3 D4', 'A5 - F#5 D5 - -'],
      ['E3 G3 B3', 'G5 - E5 B4 - E5'],
      ['F#3 A3 C#4', 'F#5 - C#5 A4 - -'],
      ['G2 D3 B3', 'B4 D5 G5 - F#5 D5'],
      ['A2 E3 C#4', 'C#5 E5 A5 - - -'],
      ['G2 D3 B3', 'G5 - F#5 E5 - D5'],
      ['D3 A3 F#4', 'D5 - - A4 - D4'],
    ],
  },
  garden: {
    voice: 'flute',
    bar: 4.4,
    bars: [
      ['A2 E3 C4', 'E5 - - D5'],
      ['F3 C4 E4', 'C5 - - A4'],
      ['C3 G3 E4', 'G4 - C5 -'],
      ['G3 B3 D4', 'D5 - - -'],
      ['A2 E3 C4', 'E5 - G5 -'],
      ['F3 C4 E4', 'A5 - - G5'],
      ['D3 A3 F4', 'F5 - E5 D5'],
      ['E3 G3 D4', 'E5 - - -'],
      ['F3 C4 E4', 'A5 - G5 E5'],
      ['C3 G3 E4', 'G5 - - E5'],
      ['D3 A3 F4', 'D5 - F5 -'],
      ['A2 E3 C4', 'E5 - - C5'],
      ['F3 C4 E4', 'C5 - D5 E5'],
      ['G3 B3 D4', 'D5 - - B4'],
      ['F3 A3 C4', 'C5 - A4 -'],
      ['C3 G3 E4', 'G4 - - -'],
    ],
  },
  stars: {
    voice: 'bell',
    bar: 4.2,
    bars: [
      ['G2 D3 B3', 'B5 - - D6'],
      ['C3 G3 E4', 'G5 - - -'],
      ['G2 D3 B3', 'B5 - A5 -'],
      ['D3 A3 F#4', 'A5 - - -'],
      ['E3 B3 G4', 'G5 - - B5'],
      ['C3 G3 E4', 'E5 - G5 -'],
      ['A2 E3 C4', 'A5 - - E5'],
      ['D3 A3 F#4', 'D5 - - -'],
      ['C3 G3 E4', 'E5 - G5 -'],
      ['G2 D3 B3', 'D5 - - B5'],
      ['C3 G3 E4', 'A5 - G5 -'],
      ['E3 B3 G4', 'E5 - - -'],
      ['A2 E3 C4', 'A5 - C6 -'],
      ['D3 A3 F#4', 'B5 - A5 -'],
      ['C3 G3 E4', 'G5 - - E5'],
      ['G2 D3 B3', 'G5 - - -'],
    ],
  },
} satisfies Record<string, Song>

export type SongName = keyof typeof songs

const SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  B: 11,
}

/** Frequency in Hz of a note such as "F#4" */
function pitchOf(note: string): number {
  const semitone = SEMITONES[note.slice(0, -1)]
  const octave = Number(note.slice(-1))
  if (semitone === undefined || Number.isNaN(octave)) throw new Error(`Not a note: '${note}'`)
  return 440 * 2 ** ((semitone - 9) / 12 + octave - 4)
}

interface Note {
  /** Frequency in Hz */
  pitch: number
  /** Start in seconds from the start of the bar */
  at: number
  /** Loudness from 0 to 1 */
  volume: number
}

interface Bar {
  voice: Voice
  /** In seconds */
  length: number
  /** Frequencies in Hz */
  chord: number[]
  notes: Note[]
}

/** Bars that belong together and are varied together */
const PHRASE = 4
/** G3; the melody does not go lower, where it would get lost in the chords */
const LOWEST = 195

/** Orders in which the notes of a chord are played one by one; the first one is as written */
const patterns = [
  [0, 1, 2, 1],
  [2, 1, 0, 1],
  [0, 2, 1, 2],
  [0, 1, 2, null],
  [0, null, 2, 1],
]

/** Only the notes of the chord, an octave higher */
function brokenChord(bar: Bar, pattern: (number | null)[]): Bar {
  const notes = pattern.flatMap((index, i) =>
    index === null
      ? []
      : [{ pitch: bar.chord[index] * 2, at: (i * bar.length) / pattern.length, volume: 0.5 }],
  )
  return { ...bar, notes }
}

/** The phrase played a little differently: lower, with fewer notes, or with notes of the chord added */
function varyMelody(phrase: Bar[], random: () => number): Bar[] {
  const dice = random()
  if (dice < 0.25) {
    const lower = phrase.map((bar) => ({
      ...bar,
      notes: bar.notes.map((note) => ({ ...note, pitch: note.pitch / 2 })),
    }))
    if (lower.every((bar) => bar.notes.every(({ pitch }) => pitch >= LOWEST))) return lower
  }
  if (dice < 0.5) {
    // The first note stays, so that the melody can still be recognized
    return phrase.map((bar) => ({
      ...bar,
      notes: bar.notes.filter((_, i) => i === 0 || random() < 0.5),
    }))
  }
  if (dice < 0.8) {
    return phrase.map((bar) => {
      // Between the last note of the bar and its end, where the melody only rings
      const at = ((bar.notes.at(-1)?.at ?? 0) + bar.length) / 2
      const pitch = bar.chord[1 + Math.floor(random() * 2)] * 2
      return random() < 0.6 ? { ...bar, notes: [...bar.notes, { pitch, at, volume: 0.4 }] } : bar
    })
  }
  return phrase
}

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)]
}

/**
 * All bars of a song. It goes through its chords twice: with the melody, and then with only the
 * notes of the chords, so that the melody does not tire. Without `random` it is played as written,
 * and with it every time a little differently.
 */
export function barsOf(name: SongName, random?: () => number): Bar[] {
  const { voice, bar: length, bars }: Song = songs[name]
  const written = bars.map(([chord, melody]): Bar => {
    const slots = melody.split(' ')
    return {
      voice,
      length,
      chord: chord.split(' ').map(pitchOf),
      notes: slots.flatMap((note, i) =>
        note === '-'
          ? []
          : [{ pitch: pitchOf(note), at: (i * length) / slots.length, volume: i === 0 ? 1 : 0.8 }],
      ),
    }
  })
  if (!random) return [...written, ...written.map((bar) => brokenChord(bar, patterns[0]))]

  const phrases = Array.from({ length: written.length / PHRASE }, (_, i) =>
    written.slice(i * PHRASE, (i + 1) * PHRASE),
  )
  const broken = (phrase: Bar[]) => {
    const pattern = pick(patterns, random)
    return phrase.map((bar) => brokenChord(bar, pattern))
  }
  // In one of the inner phrases the melody may rest; the first and the last one always carry it
  const resting = random() < 0.6 ? 1 + Math.floor(random() * (phrases.length - 2)) : undefined
  return [
    ...phrases.flatMap((phrase, i) =>
      i === resting ? broken(phrase) : varyMelody(phrase, random),
    ),
    ...phrases.flatMap(broken),
  ]
}
