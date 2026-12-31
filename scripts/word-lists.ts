import { createHash } from 'crypto'
import * as fs from 'fs'

import type { DictionaryId } from '../src/lib/types'
import wordlistEn from './wordlist-en'

const CACHE_DIR = 'node_modules/.cache/word-lists'

/**
 * Only lists whose license lets the game be sold without publishing it belong here: the words end
 * up in the boards that ship. Both are CC0, pinned to a commit so that boards can be rebuilt.
 */
const sources = {
  // https://gitlab.com/strepon/czech-cc0-dictionaries
  cs: {
    url: 'https://gitlab.com/strepon/czech-cc0-dictionaries/-/raw/0a9f0b748d08b5a45a01a821f51ce3296e4c8700/hunspell/cs_CZ_unmunched.dic',
    sha256: '44b6dcdf5041ddb294d1ef891a363e712cec86782853951084de0b6c694e4ef8',
  },
  // https://github.com/enz/german-wordlist
  de: {
    url: 'https://raw.githubusercontent.com/enz/german-wordlist/1071d87d9535b57b80ec076c699f2578a28ee9dc/words',
    sha256: '20095928ca70974fb5d86e44f10181cee16e2831b0d4b1a4ddd12c261aebc5e9',
  },
}

/** Everyday words the Czech list lacks */
const extraCs = [
  ...['tenhle', 'tahle', 'tohle', 'tihle', 'tyhle', 'tuhle', 'téhle', 'tomhle', 'takhle'],
  ...['kvočka', 'kvočky', 'kvočce', 'kvočku', 'kvočko', 'kvočkou', 'kvoček'],
  ...['truhelka', 'truhelky', 'truhelce', 'truhelku', 'truhelko', 'truhelkou', 'truhelek'],
  ...['klepot', 'klepotu', 'klepotem', 'klepoty', 'hrkot', 'hrkotu', 'hrkotem', 'hrkoty'],
  ...['kaprál', 'kaprála', 'kaprálové', 'kaprálem', 'kaprálů', 'kaprály'],
]

async function download(id: keyof typeof sources): Promise<string> {
  const { url, sha256 } = sources[id]
  const file = `${CACHE_DIR}/${sha256}`
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8')

  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  const content = Buffer.from(await response.arrayBuffer())
  const actual = createHash('sha256').update(content).digest('hex')
  if (actual !== sha256) throw new Error(`${url} has changed: its SHA-256 is ${actual}`)
  fs.mkdirSync(CACHE_DIR, { recursive: true })
  fs.writeFileSync(file, content)
  return content.toString('utf8')
}

/** All words in lower case, without names where the spelling tells them apart */
export async function readWords(
  id: DictionaryId,
  minLength: number,
  maxLength: number,
): Promise<Set<string>> {
  const fits = (word: string) => word.length >= minLength && word.length <= maxLength
  if (id === 'en') return new Set(wordlistEn.filter(fits))

  const lines = (await download(id)).split('\n').map((line) => line.trim())
  // German nouns are capitalised; in Czech a capital means a name
  const shape = id === 'de' ? /^\p{L}\p{Ll}+$/u : /^\p{Ll}+$/u
  const words = lines.filter((word) => fits(word) && shape.test(word))
  return new Set([...words, ...(id === 'cs' ? extraCs : [])].map((word) => word.toLowerCase()))
}
