import { gainOf } from '#lib/audio.ts'
import { type SongName, barsOf, songs } from '#lib/songs.ts'

type Bar = ReturnType<typeof barsOf>[number]

/** Quiet enough to stay behind the sounds of the game */
const VOLUME = 0.9
/** Seconds in which the music comes in and goes away */
const FADE = 1.5
/** Bars are handed to the browser this many seconds ahead, so that a busy page does not break the music */
const AHEAD = 2

/** Between the two, at random: people never play two notes quite the same */
function between(low: number, high: number): number {
  return low + Math.random() * (high - low)
}

function createNoise(context: BaseAudioContext, seconds: number, channels = 1): AudioBuffer {
  const { sampleRate } = context
  const length = Math.ceil(seconds * sampleRate)
  const buffer = new AudioBuffer({ length, numberOfChannels: channels, sampleRate })
  for (let channel = 0; channel < channels; channel++) {
    const samples = buffer.getChannelData(channel)
    for (let i = 0; i < length; i++) samples[i] = between(-1, 1)
  }
  return buffer
}

/** The echo of a large wooden room: noise that fades away, its high tones first */
function createEcho(context: BaseAudioContext): ConvolverNode {
  const buffer = createNoise(context, 4, 2)
  for (const channel of [0, 1]) {
    const samples = buffer.getChannelData(channel)
    let smooth = 0
    for (let i = 0; i < samples.length; i++) {
      const left = 1 - i / samples.length
      smooth += (0.03 + 0.3 * left ** 4) * (samples[i] - smooth)
      samples[i] = smooth * left ** 3
    }
  }
  return new ConvolverNode(context, { buffer })
}

/**
 * Where the notes go: straight out and through the echo, both under one volume. `level` is what the
 * player chose, from 0 to 100.
 */
export function createStage(context: BaseAudioContext, level: number) {
  const volume = new GainNode(context, { gain: 0 })
  // Takes the sharp edge off everything
  const input = new BiquadFilterNode(context, { type: 'lowpass', frequency: 3200, Q: 0 })
  input.connect(volume)
  input
    .connect(createEcho(context))
    .connect(new GainNode(context, { gain: 0.7 }))
    .connect(volume)
  volume.connect(context.destination)
  /** Glides there from wherever the volume is now, so that nothing clicks */
  function glide(next: number, seconds: number) {
    volume.gain.setTargetAtTime(gainOf(next) * VOLUME, context.currentTime, seconds / 5)
  }
  glide(level, FADE)
  return { input, volume, glide }
}

interface Envelope {
  start: number
  /** Seconds to full loudness */
  attack: number
  /** Seconds to silence, with the attack */
  length: number
  volume: number
}

/** Plays the source with a loudness that rises and then fades away */
function shape(
  output: AudioNode,
  source: AudioScheduledSourceNode,
  { start, attack, length, volume }: Envelope,
) {
  const gain = new GainNode(output.context, { gain: 0 })
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(volume, start + attack)
  gain.gain.setTargetAtTime(0, start + attack, (length - attack) / 6)
  source.connect(gain).connect(output)
  source.start(start)
  source.stop(start + length)
}

/**
 * A plucked string (Karplus-Strong): a short noise runs round and round a loop as long as one
 * wave, and each round smooths it, as a real string loses its high tones first.
 */
function createString(context: BaseAudioContext, pitch: number, seconds: number) {
  const { sampleRate } = context
  const buffer = createNoise(context, seconds)
  const samples = buffer.getChannelData(0)
  // The smoothing delays the loop by half a sample
  const wave = Math.round(sampleRate / pitch - 0.5)
  // Plucked with a soft fingertip: without the high tones of the noise and without its offset
  for (let pass = 0; pass < 4; pass++) {
    let previous = samples[wave - 1]
    for (let i = 0; i < wave; i++) {
      const current = samples[i]
      samples[i] = (previous + current) / 2
      previous = current
    }
  }
  const first = samples.subarray(0, wave)
  const mean = first.reduce((sum, sample) => sum + sample, 0) / wave
  const power = Math.sqrt(first.reduce((sum, sample) => sum + (sample - mean) ** 2, 0) / wave)
  for (let i = 0; i < wave; i++) samples[i] = (samples[i] - mean) / (power * 3)
  const loss = 0.001 ** (wave / (sampleRate * seconds))
  for (let i = wave; i < samples.length; i++) {
    samples[i] = (loss * (samples[i - wave] + samples[Math.max(i - wave - 1, 0)])) / 2
  }
  // The loop has a whole number of samples, so the speed puts it in tune
  const playbackRate = (pitch * (wave + 0.5)) / sampleRate
  return new AudioBufferSourceNode(context, { buffer, playbackRate })
}

type Player = (output: AudioNode, pitch: number, start: number, volume: number) => void

const voices: Record<Bar['voice'], Player> = {
  harp(output, pitch, start, volume) {
    const string = createString(output.context, pitch, 3.5)
    shape(output, string, { start, attack: 0.004, length: 3.2, volume: volume * 0.5 })
  },
  /** Struck with a felt mallet: the higher tones are gone soon and the lowest one rings on */
  bell(output, pitch, start, volume) {
    const tones = [
      { ratio: 1, length: 5, loudness: 0.15 },
      // Just beside the first one, so that the tone gently sways
      { ratio: 1.0015, length: 4, loudness: 0.06 },
      { ratio: 2.003, length: 1.6, loudness: 0.03 },
      { ratio: 3.98, length: 0.4, loudness: 0.012 },
    ]
    for (const { ratio, length, loudness } of tones) {
      const tone = new OscillatorNode(output.context, { frequency: pitch * ratio })
      shape(output, tone, { start, attack: 0.02, length, volume: volume * loudness })
    }
  },
  flute(output, pitch, start, volume) {
    const { context } = output
    const length = between(3, 3.4)
    const sway = new OscillatorNode(context, { frequency: between(4.2, 5) })
    // In hundredths of a semitone; a player adds it only once the tone stands
    const depth = new GainNode(context, { gain: 0 })
    depth.gain.setValueAtTime(0, start + 0.4)
    depth.gain.linearRampToValueAtTime(9, start + 1.4)
    sway.connect(depth)
    sway.start(start)
    sway.stop(start + length)
    for (const [ratio, loudness] of [
      [1, 0.15],
      [2, 0.025],
      [3, 0.008],
    ]) {
      const tone = new OscillatorNode(context, { frequency: pitch * ratio })
      depth.connect(tone.detune)
      shape(output, tone, { start, attack: 0.3, length, volume: volume * loudness })
    }
    const air = new BiquadFilterNode(context, { type: 'bandpass', frequency: pitch * 1.5, Q: 1.5 })
    air.connect(output)
    const breath = new AudioBufferSourceNode(context, { buffer: createNoise(context, 1.5) })
    shape(air, breath, { start, attack: 0.15, length: 1.5, volume: volume * 0.02 })
  },
}

/** The chord under the melody, soft like far strings. It swells and overlaps with the next one. */
function playChord(output: AudioNode, bar: Bar, start: number) {
  const { context } = output
  const muffle = new BiquadFilterNode(context, { type: 'lowpass', frequency: 700, Q: 0 })
  muffle.connect(output)
  // Tones slightly out of tune and apart from each other sound like more players
  for (const side of [-1, 0, 1]) {
    const place = new StereoPannerNode(context, { pan: side * 0.6 })
    place.connect(muffle)
    for (const frequency of bar.chord) {
      const detune = side * 6 + between(-2, 2)
      const tone = new OscillatorNode(context, { type: 'triangle', frequency, detune })
      const length = bar.length * 2
      shape(place, tone, { start, attack: bar.length * 0.5, length, volume: 0.025 })
    }
  }
}

export function playBar(output: AudioNode, bar: Bar, start: number) {
  playChord(output, bar, start)
  for (const { pitch, at, volume } of bar.notes) {
    const place = new StereoPannerNode(output.context, { pan: between(-0.25, 0.25) })
    place.connect(output)
    voices[bar.voice](place, pitch, start + at + between(0, 0.035), volume * between(0.8, 1))
  }
}

/** Plays the song over and over, or all of them in turn */
export function startMusic(context: AudioContext, song: SongName | 'all', level: number) {
  const names = Object.keys(songs) as SongName[]
  // Another song first each time, so that short games do not always hear the same one
  let index = song === 'all' ? Math.floor(Math.random() * names.length) : names.indexOf(song)
  const heard = new Set<SongName>()
  /** As written for the first time, and then every time a little differently */
  function nextRound() {
    const name = names[index]
    const round = barsOf(name, heard.has(name) ? Math.random : undefined)
    heard.add(name)
    return round
  }
  let bars = nextRound()
  let position = 0
  let next = context.currentTime + 0.1
  const { input, volume, glide } = createStage(context, level)

  function schedule() {
    while (next < context.currentTime + AHEAD) {
      // After the page was stuck, go on from now instead of catching up
      next = Math.max(next, context.currentTime)
      const bar = bars[position++]
      playBar(input, bar, next)
      next += bar.length
      if (position < bars.length) continue
      position = 0
      // A breath before the next song
      next += bar.length / 2
      if (song === 'all') index = (index + 1) % names.length
      bars = nextRound()
    }
  }
  schedule()
  const timer = setInterval(schedule, 500)

  return {
    setLevel(next: number) {
      glide(next, 0.3)
    },
    /** Fades the music out */
    stop() {
      clearInterval(timer)
      glide(0, FADE)
      setTimeout(() => volume.disconnect(), FADE * 1000)
    },
  }
}
