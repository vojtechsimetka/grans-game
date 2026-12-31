/** At this volume, from 0 to 100, everything is as loud as it was written */
export const DEFAULT_VOLUME = 75

/** How many times louder that volume is. Squared, because the ear hears low volumes finely. */
export function gainOf(volume: number): number {
  return (volume / DEFAULT_VOLUME) ** 2
}

/** The saved volume; sounds used to be saved only as "on" or "off" */
export function readVolume(stored: string | null): number {
  if (stored === 'off') return 0
  const volume = stored ? Number(stored) : NaN
  return volume >= 0 && volume <= 100 ? volume : DEFAULT_VOLUME
}

let context: AudioContext | undefined

/** Browsers allow sound only after a click or tap, so call this from one */
export function unlockAudio(): AudioContext {
  context ??= new AudioContext()
  // Phones also stop the sound when the game was in the background
  if (context.state !== 'running') void context.resume()
  return context
}

/** The context, unless nothing can be heard: notes would pile up and play all at once later */
export function runningAudio(): AudioContext | undefined {
  return context?.state === 'running' ? context : undefined
}

/** Holds all sound while the game is in the background, and goes on where it stopped */
export function followVisibility() {
  if (document.hidden) void context?.suspend()
  else void context?.resume()
}
