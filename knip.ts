import type { KnipConfig } from 'knip'

// `pnpm knip` runs this twice: `knip && knip --production`. The trailing `!` marks what ships, so
// the second pass reports code that only its own tests or tooling reach.
const config: KnipConfig = {
  entry: ['src/app.html!', 'src/routes/**/*!'],
  project: ['src/**/*!', 'scripts/**'],
  paths: {
    '$app/*': ['node_modules/@sveltejs/kit/src/runtime/app/*'],
    '$lib/*': ['src/lib/*'],
  },
  // scripts/generate-boards.ts reads its files by path
  ignoreDependencies: ['dictionary-de'],
  ignoreIssues: {
    'src/lib/components/ui/**/index.ts': ['exports', 'types'],
  },
  ignoreExportsUsedInFile: true,
}

export default config
