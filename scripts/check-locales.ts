// Fails when the locale files differ in their keys, or when a text is missing or unused:
// `pnpm check-locales`. Texts are found by their literal key, as in $_('home.play').
import fs from 'fs'

const SOURCE_DIR = 'src'
const LOCALE_DIR = `${SOURCE_DIR}/lib/locales`

type Texts = { [key: string]: string | Texts }

function flatten(texts: Texts, prefix = ''): string[] {
  return Object.entries(texts).flatMap(([key, value]) =>
    typeof value === 'string' ? [prefix + key] : flatten(value, `${prefix}${key}.`),
  )
}

const used = new Set(
  fs
    .readdirSync(SOURCE_DIR, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(svelte|ts)$/.test(file) && !file.endsWith('.test.ts'))
    .map((file) => fs.readFileSync(`${SOURCE_DIR}/${file}`, 'utf8'))
    .flatMap((source) => [...source.matchAll(/\$_\(\s*'(.*?)'/g)].map((match) => match[1])),
)

const problems: string[] = []
for (const file of fs.readdirSync(LOCALE_DIR).filter((name) => name.endsWith('.json'))) {
  const content = fs.readFileSync(`${LOCALE_DIR}/${file}`, 'utf8')
  const keys = flatten(JSON.parse(content) as Texts)
  for (const key of used) if (!keys.includes(key)) problems.push(`${file}: missing '${key}'`)
  for (const key of keys) if (!used.has(key)) problems.push(`${file}: unused '${key}'`)

  // JSON.parse silently keeps the last of two equal keys, so count the texts as they are written
  const written = content.match(/^\s*"[^"]+": "/gm)?.length ?? 0
  if (written !== keys.length) problems.push(`${file}: a key is there twice`)
}

if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exit(1)
}
