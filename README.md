# Slovolam

A calm word game for grandma. Letters lie on a board of 19 hexagons; words are found by tapping or
dragging over letters that touch. There is no timer. Every level grows a flower, and the more words
are found, the more it blooms. In full bloom it tells its message, as in the old language of
flowers.

- 200 levels in twenty areas, each with hidden theme words, plus free play
- Words in Czech, German or English, each with progress of its own; the interface speaks all three
- An interactive tutorial, offered to new players and from the help page
- Four calm pieces of music, silent until turned up in the settings. They are written as notes in
  `src/lib/songs.ts` and played by the browser, so there are no audio files
- Progress is saved in the browser (localStorage), there is no server and no account
- Opens without a connection once it was loaded (`src/service-worker`). A new version is downloaded in
  the background and shows up after the game is closed and opened again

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

GitHub Pages serves the `gh-pages` branch at <https://slovolam.simetka.cz/>:

- every push to `main` publishes the game to its root (`deploy-prod.yaml`)
- every pull request gets a preview in `pr-<number>/`, linked in a comment on it, updated with each
  push and removed when it closes (`deploy-dev-preview.yaml`)

A preview has saved progress of its own and never touches that of the real game.

## Dangerous dependency versions

- every day `audit-drift.yaml` runs `pnpm audit` on `main` and keeps one issue, "Dependency audit:
  advisories to review", in step with it: opened, updated and closed on its own
- `audit-pr.yaml` fails a pull request that adds a version with a known vulnerability

Fix one with an update or under `overrides` in `pnpm-workspace.yaml`. Both read only the lockfile;
`node scripts/report-audit-drift.ts --dry-run` shows the report without touching the issue.

## Levels

The hidden words are hand-picked in `scripts/themes.ts` and the flowers in `src/lib/data/flowers.ts`. After changing them run
`pnpm generate-boards`, which lays the words out on boards and finds everything else that can be
spelled there. A board whose hidden words did not change keeps its letters. On a changed one players keep their
stars, but lose words it no longer has. Progress is saved under the number of the level: 101, 102, ... in the first area, 201, ... in the
second, so an area can have up to 99. Add new levels at the end of an area and new areas at the end.

A new version of a word list only changes which words the boards accept, never their letters.

## Word lists

| Language | Source                                                                               | License |
| -------- | ------------------------------------------------------------------------------------ | ------- |
| Czech    | [Czech CC0 dictionaries](https://gitlab.com/strepon/czech-cc0-dictionaries)          | CC0 1.0 |
| German   | [enz/german-wordlist](https://github.com/enz/german-wordlist)                        | CC0 1.0 |
| English  | [wordnik/wordlist](https://github.com/wordnik/wordlist), in `scripts/wordlist-en.ts` | MIT     |

`scripts/word-lists.ts` downloads the Czech and German lists at a pinned commit and adds everyday
Czech words that are missing. The words end up in the published game, so do not add a list under the
GPL or a non-commercial license. The game ships the notices in `static/licenses.txt`.
