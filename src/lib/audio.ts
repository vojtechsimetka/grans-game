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
