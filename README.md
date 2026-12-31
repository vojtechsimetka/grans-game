# Babiččina hra

A calm word game for grandma. Letters lie on a board of 19 hexagons; words are found by tapping or
dragging over letters that touch. There is no timer. Every level grows a flower, and the more words
are found, the more it blooms.

- 40 levels in eight areas, each with hidden theme words, plus free play
- Words in Czech, German or English, each with a garden of its own; the interface speaks all three
- Progress is saved in the browser (localStorage), there is no server and no account

## Development

Needs Node 22.17+ and pnpm 11.

```bash
pnpm install
pnpm dev
```

| Command                | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `pnpm check:all`       | Lint, types, unused code, translations, exact versions   |
| `pnpm test`            | Unit tests                                               |
| `pnpm build`           | Static site in `build/`                                  |
| `pnpm generate-boards` | Rebuilds the boards from the dictionaries and the themes |

## Deployment

GitHub Pages serves the `gh-pages` branch at <https://vojtechsimetka.github.io/grans-game/>:

- every push to `main` publishes the game to its root (`deploy-prod.yaml`)
- every pull request gets a preview in `pr-<number>/`, linked in a comment on it, updated with each
  push and removed when it closes (`deploy-dev-preview.yaml`)

A preview has saved progress of its own and never touches that of the real game.

## Levels

The hidden words are hand-picked in `scripts/themes.ts`. After changing them run
`pnpm generate-boards`, which lays the words out on boards and finds everything else that can be
spelled there. Saved levels keep their stars, but words a new board no longer has are dropped.

The words come from the Hunspell dictionaries `dictionary-cs` (GPL-2.0) and `dictionary-de` (GPL-2.0
or GPL-3.0), including inflected forms, and from [wordnik/wordlist](https://github.com/wordnik/wordlist)
for English.
