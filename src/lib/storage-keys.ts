// The game and its previews share one localStorage. The build's own path in the
// key keeps a pull request preview from touching the progress made in the real game.
const PREFIX = `grans-game${import.meta.env.VITE_BASE_URL ?? ''}:`

export default {
  LOCALE: `${PREFIX}locale`,
  THEME: `${PREFIX}theme`,
  SOUND: `${PREFIX}sound`,
  MUSIC: `${PREFIX}music`,
  MUSIC_VOLUME: `${PREFIX}music-volume`,
  TUTORIAL: `${PREFIX}tutorial`,
  DICTIONARY: `${PREFIX}dictionary`,
  PROGRESS: `${PREFIX}progress`,
}
